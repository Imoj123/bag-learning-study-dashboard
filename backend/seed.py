import random
from datetime import datetime, timedelta

from faker import Faker

from app.database import SessionLocal
from app.models.study_group import StudyGroup
from app.models.student import Student
from app.models.activity import Activity, ActivityType

fake = Faker()


def seed_database():
    db = SessionLocal()

    try:
        # Clear existing data
        db.query(Activity).delete()
        db.query(Student).delete()
        db.query(StudyGroup).delete()
        db.commit()

        # Create one study group
        group = StudyGroup(name="Bag Learning Study Group")
        db.add(group)
        db.commit()
        db.refresh(group)

        students = []

        # Create five students
        for _ in range(5):
            student = Student(
                group_id=group.id,
                name=fake.name(),
                email=fake.unique.email()
            )

            db.add(student)
            students.append(student)

        db.commit()

        for student in students:
            db.refresh(student)

        # Activity types
        activity_types = [
            ActivityType.lesson_completed,
            ActivityType.quiz_attempted,
            ActivityType.note_added
        ]

        # Create about 50 activities
        for _ in range(50):

            student = random.choice(students)

            activity_type = random.choice(activity_types)

            score = None

            if activity_type == ActivityType.quiz_attempted:
                score = random.randint(40, 100)

            activity = Activity(
                student_id=student.id,
                type=activity_type,
                score=score,
                created_at=datetime.utcnow() - timedelta(
                    days=random.randint(0, 13),
                    hours=random.randint(0, 23)
                )
            )

            db.add(activity)

        db.commit()

        print("✅ Database seeded successfully!")

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()