import { useEffect, useState } from "react";
import api from "../api/api";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  TextField,
  Button,
  MenuItem,
  Box,
  Snackbar,
  Alert,
} from "@mui/material";

function Dashboard() {
  const [stats, setStats] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [studentId, setStudentId] = useState("");
  const [activityType, setActivityType] = useState("");
  const [score, setScore] = useState("");

  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sortDirection, setSortDirection] = useState("desc");

const loadStats = async () => {
  setLoading(true);

  try {
    const [statsResponse, chartResponse] = await Promise.all([
      api.get("/study-groups/2/stats"),
      api.get("/study-groups/2/activity-chart"),
    ]);

    setStats(statsResponse.data);
    setChartData(chartResponse.data);

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadStats();

    const interval = setInterval(() => {
      if (!submitting) {
        loadStats();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [submitting]);

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      await api.post(`/students/${studentId}/activities`, {
        type: activityType,
        score:
          activityType === "quiz_attempted"
            ? Number(score)
            : null,
      });

      setSuccess(true);

      setStudentId("");
      setActivityType("");
      setScore("");

      loadStats();

    } catch (err) {
      console.error(err);
      alert("Failed to add activity.");
    } finally {
      setSubmitting(false);
    }
  };

  const totalActivities = stats.reduce(
    (sum, student) => sum + student.total_activities,
    0,
  );

  const averageQuiz =
    stats.length > 0
      ? (
          stats.reduce(
            (sum, student) => sum + (student.average_quiz_score || 0),
            0,
          ) / stats.length
        ).toFixed(1)
      : "0.0";

  const sortedStats = [...stats].sort((a, b) => {
    if (sortDirection === "asc") {
      return (a.average_quiz_score || 0) - (b.average_quiz_score || 0);
    }

    return (b.average_quiz_score || 0) - (a.average_quiz_score || 0);
  });    

  if (loading) {
    return (
      <Container sx={{ mt: 8, textAlign: "center" }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 5, mb: 8 }}>
      <Typography
        variant="h3"
        align="center"
        sx={{
          fontWeight: 700,
          letterSpacing: 1,
          mb: 1,
        }}
      >
        Study Activity Dashboard
      </Typography>

      <Typography
        variant="h6"
        align="center"
        color="text.secondary"
        sx={{ mb: 5 }}
      >
        Study Group 2 Overview
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        <Grid item xs={12} md={4}>
          <Card
            elevation={6}
            sx={{
              borderRadius: 3,
              textAlign: "center",
              py: 2,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <CardContent>
              <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
                Students
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  mt: 1,
                  fontWeight: "bold",
                  color: "primary.main",
                }}
              >
                {stats.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            elevation={6}
            sx={{
              borderRadius: 3,
              textAlign: "center",
              py: 2,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <CardContent>
              <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
                Activities
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  mt: 1,
                  fontWeight: "bold",
                  color: "primary.main",
                }}
              >
                {totalActivities}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            elevation={6}
            sx={{
              borderRadius: 3,
              textAlign: "center",
              py: 2,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <CardContent>
              <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
                Average Quiz Score
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  mt: 1,
                  fontWeight: "bold",
                  color: "primary.main",
                }}
              >
                {averageQuiz}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Paper
        elevation={6}
        sx={{
          overflow: "hidden",
          mb: 5,
          borderRadius: 3,
        }}
      >
        <Table>
          <TableHead
            sx={{
              backgroundColor: "#1976d2",
            }}
          >
            <TableRow>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Student
              </TableCell>

              <TableCell
                align="center"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Total Activities
              </TableCell>

              <TableCell
                align="center"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Lessons
              </TableCell>

              <TableCell
                align="center"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Quizzes
              </TableCell>

              <TableCell
                align="center"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Notes
              </TableCell>

            <TableCell
              align="center"
              onClick={() =>
                setSortDirection(
                  sortDirection === "asc" ? "desc" : "asc"
                )
              }
              sx={{
                color: "white",
                fontWeight: "bold",
                fontSize: 16,
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              Average Quiz {sortDirection === "asc" ? "▲" : "▼"}
            </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 16,
                }}
              >
                Last Active
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sortedStats.map((student) => (
              <TableRow
                key={student.student_id}
                hover
                sx={{
                  "&:nth-of-type(even)": {
                    backgroundColor: "#fafafa",
                  },
                }}
              >
                <TableCell sx={{ fontWeight: 500 }}>
                  {student.student_name}
                </TableCell>

                <TableCell align="center">{student.total_activities}</TableCell>

                <TableCell align="center">
                  {student.lessons_completed}
                </TableCell>

                <TableCell align="center">
                  {student.quizzes_attempted}
                </TableCell>

                <TableCell align="center">{student.notes_added}</TableCell>

                <TableCell align="center">
                  {student.average_quiz_score
                    ? Number(student.average_quiz_score).toFixed(1)
                    : "-"}
                </TableCell>

                <TableCell>
                  {student.last_active
                    ? new Date(student.last_active).toLocaleString()
                    : "-"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
      
      <Paper
        elevation={6}
        sx={{
          p: 3,
          mb: 5,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          Activity Over Time (Last 14 Days)
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="activities"
              stroke="#1976d2"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </Paper>
      
      <Paper
        elevation={6}
        sx={{
          p: 5,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            mb: 4,
          }}
        >
          Add Activity
        </Typography>

        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={3}
          flexWrap="wrap"
        >
          <TextField
            select
            label="Student"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            sx={{
              minWidth: 260,
            }}
          >
            {stats.map((student) => (
              <MenuItem key={student.student_id} value={student.student_id}>
                {student.student_name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Activity Type"
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
            sx={{
              minWidth: 260,
            }}
          >
            <MenuItem value="lesson_completed">Lesson Completed</MenuItem>

            <MenuItem value="quiz_attempted">Quiz Attempted</MenuItem>

            <MenuItem value="note_added">Note Added</MenuItem>
          </TextField>

          {activityType === "quiz_attempted" && (
            <TextField
              label="Quiz Score"
              type="number"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              sx={{
                width: 180,
              }}
            />
          )}

          <Button
            variant="contained"
            size="large"
            disabled={
              submitting ||
              !studentId ||
              !activityType
            }
            onClick={handleSubmit}
            sx={{
              px: 5,
              height: 56,
              fontWeight: "bold",
              borderRadius: 2,
              textTransform: "none",
              fontSize: 16,
            }}
          >
            {submitting ? "Adding..." : "Add Activity"}
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
      >
        <Alert
          severity="success"
          onClose={() => setSuccess(false)}
          sx={{ width: "100%" }}
        >
          Activity added successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Dashboard;
