# NOTES.md

## 1. Schema

I designed the database using three tables: StudyGroup, Student and Activity. Each study group can contain many students, and each student can have many activities. The Activity table stores the activity type, an optional quiz score and the date the activity was created. This keeps the data normalised and avoids storing duplicate information.

If the Activity table contained millions of rows, I would add an index on `student_id` because it is used frequently when retrieving a student's activities. I would also add an index on `created_at` to speed up sorting and recent activity queries. Since the statistics endpoint filters by student and groups data, a composite index on `(student_id, created_at)` would also improve performance.

---

## 2. API

The `/study-groups/{id}/stats` endpoint currently performs the aggregation directly in SQL using `COUNT`, `SUM`, `AVG` and `MAX`, which is much more efficient than loading every activity into Python first.

If the application had around 100 000 activities and the endpoint was being called frequently, I would introduce caching so repeated requests do not recalculate the same statistics every time. I would also ensure that the database has the appropriate indexes and, if necessary, consider using a materialized view to store precomputed statistics that refresh periodically.

---

## 3. Frontend

When the user submits the Add Activity form, the submit button is disabled while the request is being processed. If the request succeeds, a success notification is displayed, the dashboard refreshes immediately and the form is cleared.

If the request fails, an error message is shown and the user's selections remain on the screen. This allows the user to correct the problem or try again without having to re-enter all the information.

---

## 4. Bug Hunt

The first issue is that the `useEffect()` hook does not include a dependency array. This causes it to run after every render, repeatedly fetching data and creating an infinite loop. The fix is to provide a dependency array such as `[studentId]` or `[]`, depending on the intended behaviour.

The second issue is that the fetch request does not check whether the response was successful before calling `response.json()`. If the server returns an error such as 404 or 500, the component may still try to parse the response and fail. The fix is to check `response.ok` before parsing the JSON and handle any errors appropriately.

Another issue is that the component has no error state. If the request fails, the user only sees the loading message. A better approach would be to store an error state and display a clear message explaining that the student information could not be loaded.

---

## 5. Trade-off & AI

Because of the time available, I focused on completing the core requirements before adding additional features. I then added a sortable student table, an activity-over-time chart using Recharts and automatic dashboard updates using polling as my Tier 3 feature. If I had another day, I would implement WebSockets or Server-Sent Events so the dashboard updates instantly instead of polling every few seconds.

I used AI mainly as a learning and debugging tool during this assessment. It helped me understand unfamiliar FastAPI, SQLAlchemy and React concepts, as well as troubleshoot errors. I did not copy solutions directly; I tested them, modified them where necessary and made sure I understood how they worked before including them in my project.