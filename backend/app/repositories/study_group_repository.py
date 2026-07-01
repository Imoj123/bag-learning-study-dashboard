from sqlalchemy.orm import Session
from sqlalchemy import func, case
from app.models.student import Student
from app.models.activity import Activity, ActivityType
from app.models.study_group import StudyGroup
from sqlalchemy import func
from datetime import datetime, timedelta



class StudyGroupRepository:

    @staticmethod
    def get_all(db: Session):
        return db.query(StudyGroup).all()

    @staticmethod
    def get_by_id(db: Session, group_id: int):
        return db.query(StudyGroup).filter(
            StudyGroup.id == group_id
        ).first()

    @staticmethod
    def create(db: Session, group: StudyGroup):
        db.add(group)
        db.commit()
        db.refresh(group)
        return group

    @staticmethod
    def get_group_stats(db: Session, group_id: int):
        return (
            db.query(
                Student.id.label("student_id"),
                Student.name.label("student_name"),

                func.count(Activity.id).label("total_activities"),

                func.sum(
                    case(
                        (Activity.type == ActivityType.lesson_completed, 1),
                        else_=0
                    )
                ).label("lessons_completed"),

                func.sum(
                    case(
                        (Activity.type == ActivityType.quiz_attempted, 1),
                        else_=0
                    )
                ).label("quizzes_attempted"),

                func.sum(
                    case(
                        (Activity.type == ActivityType.note_added, 1),
                        else_=0
                    )
                ).label("notes_added"),

                func.avg(
                    case(
                        (Activity.type == ActivityType.quiz_attempted, Activity.score),
                        else_=None
                    )
                ).label("average_quiz_score"),

                func.max(Activity.created_at).label("last_active"),
            )
            .outerjoin(
                Activity,
                Student.id == Activity.student_id
            )
            .filter(Student.group_id == group_id)
            .group_by(Student.id, Student.name)
            .all()
        )    

    @staticmethod
    def get_activity_chart(db: Session, group_id: int):

        fourteen_days_ago = datetime.utcnow() - timedelta(days=13)

        results = (
            db.query(
                func.date(Activity.created_at).label("date"),
                func.count(Activity.id).label("activities")
            )
            .join(Student, Student.id == Activity.student_id)
            .filter(Student.group_id == group_id)
            .filter(Activity.created_at >= fourteen_days_ago)
            .group_by(func.date(Activity.created_at))
            .order_by(func.date(Activity.created_at))
            .all()
        )

        data = {
            str(row.date): row.activities
            for row in results
        }

        chart = []

        for i in range(14):
            day = (
                fourteen_days_ago + timedelta(days=i)
            ).date()

            chart.append({
                "date": str(day),
                "activities": data.get(str(day), 0)
            })

        return chart

