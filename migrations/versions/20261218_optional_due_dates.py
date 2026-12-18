"""Allow tasks and subtasks without deadlines.

Revision ID: b658f5c934f2
Revises: 242a1dd186ed
"""
from alembic import op
import sqlalchemy as sa

revision = "b658f5c934f2"
down_revision = "242a1dd186ed"
branch_labels = None
depends_on = None

TABLES = ("tasks_table", "subtasks_table")


def upgrade():
    for table in TABLES:
        with op.batch_alter_table(table) as batch:
            batch.alter_column("due", existing_type=sa.DateTime(), nullable=True)


def downgrade():
    # An automatic rollback must never invent deadlines for undated work.
    for table in TABLES:
        items = sa.table(table, sa.column("due"))
        missing = sa.select(sa.func.count()).select_from(items).where(items.c.due.is_(None))
        if op.get_bind().scalar(missing):
            raise RuntimeError("Set due dates on undated tasks and subtasks before downgrading.")
    for table in reversed(TABLES):
        with op.batch_alter_table(table) as batch:
            batch.alter_column("due", existing_type=sa.DateTime(), nullable=False)
