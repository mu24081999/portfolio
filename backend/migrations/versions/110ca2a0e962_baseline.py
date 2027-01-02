"""baseline

Revision ID: 110ca2a0e962
Revises:
Create Date: 2026-12-30 19:57:03.777640

"""

from collections.abc import Sequence

# revision identifiers, used by Alembic.
revision: str = "110ca2a0e962"
down_revision: str | Sequence[str] | None = None
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
