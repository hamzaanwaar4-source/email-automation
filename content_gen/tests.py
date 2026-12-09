from django.test import TestCase

from .models import ContentPiece


class ContentPieceModelTestCase(TestCase):
    """Unit tests for the ContentPiece model."""

    def test_content_piece_str(self):
        piece = ContentPiece.objects.create(
            topic="AI Email Automation",
            type="BLOG",
            body="Sample generated blog content.",
            platform="WordPress",
        )
        self.assertEqual(str(piece), "BLOG: AI Email Automation")
        self.assertEqual(piece.platform, "WordPress")
