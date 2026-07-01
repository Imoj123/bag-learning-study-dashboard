from sqlalchemy.orm import Session

from app.models.student import Student


class StudentRepository:

    @staticmethod
    def get_all(db: Session):
        return db.query(Student).all()

    @staticmethod
    def get_by_id(db: Session, student_id: int):
        return db.query(Student).filter(
            Student.id == student_id
        ).first()

    @staticmethod
    def get_by_group(db: Session, group_id: int):
        return (
            db.query(Student)
            .filter(Student.group_id == group_id)
            .all()
        )

    @staticmethod
    def create(db: Session, student: Student):
        db.add(student)
        db.commit()
        db.refresh(student)
        return student