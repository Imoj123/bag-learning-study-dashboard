from sqlalchemy.orm import Session

from app.models.activity import Activity


class ActivityRepository:

    @staticmethod
    def get_all(
        db: Session,
        activity_type: str | None = None,
        limit: int = 20,
        offset: int = 0
    ):
        query = db.query(Activity)

        if activity_type:
            query = query.filter(
                Activity.type == activity_type
            )

        return (
            query.order_by(Activity.created_at.desc())
                 .offset(offset)
                 .limit(limit)
                 .all()
        )

    @staticmethod
    def get_by_student(
        db: Session,
        student_id: int,
        activity_type: str | None = None,
        limit: int = 20,
        offset: int = 0
    ):
        query = db.query(Activity).filter(
            Activity.student_id == student_id
        )

        if activity_type:
            query = query.filter(
                Activity.type == activity_type
            )

        return (
            query.order_by(Activity.created_at.desc())
                 .offset(offset)
                 .limit(limit)
                 .all()
        )

    @staticmethod
    def create(db: Session, activity: Activity):
        db.add(activity)
        db.commit()
        db.refresh(activity)
        return activity