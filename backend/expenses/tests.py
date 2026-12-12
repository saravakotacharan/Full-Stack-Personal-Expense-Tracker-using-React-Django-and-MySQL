
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status

from .models import Transaction


class ExpenseTrackerTests(APITestCase):

    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )

        self.client.force_authenticate(user=self.user)

    def test_dashboard_summary(self):
        Transaction.objects.create(
            user=self.user,
            transaction_type='income',
            category='Salary',
            amount=50000,
            description='Monthly salary',
            date='2026-12-12'
        )

        response = self.client.get('/api/dashboard/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['total_income'], '50000.00')

    def test_create_transaction(self):
        data = {
            'transaction_type': 'expense',
            'category': 'Food',
            'amount': '500',
            'description': 'Lunch',
            'date': '2026-12-12'
        }

        response = self.client.post(
            '/api/transactions/',
            data,
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Transaction.objects.count(), 1)

    def test_user_sees_only_own_transactions(self):
        other_user = User.objects.create_user(
            username='anotheruser',
            password='testpass123'
        )

        Transaction.objects.create(
            user=other_user,
            transaction_type='income',
            category='Salary',
            amount=10000,
            date='2026-12-12'
        )

        response = self.client.get('/api/transactions/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_unauthenticated_dashboard_access(self):
        self.client.force_authenticate(user=None)

        response = self.client.get('/api/dashboard/')

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )
