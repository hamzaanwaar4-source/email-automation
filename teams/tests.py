from django.db import IntegrityError
from django.test import TestCase

from .models import TeamActivity, TeamMember


class TeamsModelsTestCase(TestCase):
    """Unit tests for TeamMember and TeamActivity models."""

    def setUp(self):
        self.member = TeamMember.objects.create(
            name="Hamza Anwaar",
            role="Engineer",
            email="hamza@example.com",
        )

    def test_team_member_defaults_and_str(self):
        self.assertEqual(str(self.member), "Hamza Anwaar")
        self.assertEqual(self.member.status, "Offline")
        self.assertEqual(self.member.location, "Remote")

    def test_team_member_unique_email(self):
        with self.assertRaises(IntegrityError):
            TeamMember.objects.create(
                name="Duplicate",
                role="Analyst",
                email="hamza@example.com",
            )

    def test_team_activity_creation_and_str(self):
        activity = TeamActivity.objects.create(
            member=self.member,
            action="Sent weekly report",
        )
        self.assertEqual(str(activity), "Hamza Anwaar: Sent weekly report")
        self.assertEqual(self.member.activities.count(), 1)
