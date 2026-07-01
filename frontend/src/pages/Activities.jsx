import { useEffect, useState } from "react";
import api from "../api/api";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Chip,
} from "@mui/material";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [type, setType] = useState("");

  useEffect(() => {
    let url = "/activities/";

    if (type !== "") {
      url += `?type=${type}`;
    }

    api.get(url)
      .then((response) => {
        setActivities(response.data);
      })
      .catch((error) => {
        console.error(error);
      });

  }, [type]);

  return (
    <Container maxWidth="lg" sx={{ mt: 6 }}>

      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ mb: 4 }}
      >
        Activities
      </Typography>

      <Box
        display="flex"
        justifyContent="flex-start"
        mb={3}
      >
        <FormControl sx={{ width: 250 }}>
          <InputLabel>Activity Type</InputLabel>

          <Select
            value={type}
            label="Activity Type"
            onChange={(e) => setType(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>

            <MenuItem value="lesson_completed">
              Lesson Completed
            </MenuItem>

            <MenuItem value="quiz_attempted">
              Quiz Attempted
            </MenuItem>

            <MenuItem value="note_added">
              Note Added
            </MenuItem>

          </Select>
        </FormControl>
      </Box>

      <Paper elevation={5}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell align="center"><strong>ID</strong></TableCell>
              <TableCell><strong>Student</strong></TableCell>
              <TableCell><strong>Activity</strong></TableCell>
              <TableCell align="center"><strong>Score</strong></TableCell>
              <TableCell><strong>Created</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {activities.map((activity) => (

              <TableRow
                key={activity.id}
                sx={{
                  "&:nth-of-type(odd)": {
                    backgroundColor: "#fafafa",
                  },
                }}
              >

                <TableCell align="center">
                  {activity.id}
                </TableCell>

                <TableCell>
                  {activity.student_id}
                </TableCell>

                <TableCell>
                  <Chip
                    label={activity.type.replace("_", " ")}
                    color={
                      activity.type === "quiz_attempted"
                        ? "success"
                        : activity.type === "lesson_completed"
                        ? "primary"
                        : "warning"
                    }
                    size="small"
                  />
                </TableCell>

                <TableCell align="center">
                  {activity.score ?? "-"}
                </TableCell>

                <TableCell>
                  {new Date(activity.created_at).toLocaleString()}
                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>
      </Paper>

    </Container>
  );
}

export default Activities;