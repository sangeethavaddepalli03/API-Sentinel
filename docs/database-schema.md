# Database schema (planned; models are added phase by phase)

- User 1-* APIEndpoint
- APIEndpoint 1-* TestCase, TestExecution, MonitoringResult
- TestCase 0..1-* TestExecution
- User 1-* Notification *-1 APIEndpoint

Every child record stores `userId`, and every query filters by it.
TestExecution and MonitoringResult expire after 90 days (TTL indexes).
