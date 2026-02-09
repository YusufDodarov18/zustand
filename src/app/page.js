"use client";

import { useTodo } from "@/store/todo";
import { useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  Chip,
  Stack,
  TextField,
  Box,
  Tooltip,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { Bounce, toast, ToastContainer } from "react-toastify";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useThemeStore } from "../store/theme";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export default function Page() {
  const {
    data,
    addData,
    getData,
    updatedData,
    completedData,
    deleteData,
    loading,
    error,
  } = useTodo();
  const [title, setTitle] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [id, setId] = useState();

  const { darkMode, toggleTheme } = useThemeStore();

  useEffect(() => {
    getData();
  }, []);

  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box
        sx={{
          p: 3,
          bgcolor: "#fde2e2",
          color: "#d32f2f",
          borderRadius: 2,
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Error
      </Box>
    );

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4">Zustand App</Typography>

          <Tooltip title="Toggle theme">
            <IconButton onClick={toggleTheme} color="inherit">
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Box>
        {/* Add Todo Section */}
        <Paper sx={{ p: 3, mb: 4, boxShadow: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Typography variant="h6" flex={1}>
              Add New Todo
            </Typography>
            <TextField
              label="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              sx={{ maxWidth: 400 }}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                if (!title.trim()) {
                  toast.error("Please enter a task title!");
                  return;
                }
                addData({ title: title, completed: true });
                toast.success("Task added successfully!", { autoClose: 2000 });
                setTitle("");
              }}
              sx={{ height: 56 }}
            >
              Add
            </Button>
          </Stack>
        </Paper>

        {/* Edit Todo Section */}
        <Paper sx={{ p: 3, mb: 4, boxShadow: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Typography variant="h6" flex={1}>
              Edit Task
            </Typography>
            <TextField
              label="Edit Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              fullWidth
              sx={{ maxWidth: 400 }}
            />
            <Button
              variant="contained"
              color="info"
              startIcon={<EditIcon />}
              sx={{ height: 56 }}
              onClick={() => {
                if (editTitle.trim() === "" || id === null) {
                  toast.warn("Please enter a task title");
                  return;
                } else {
                  updatedData({ id: id, title: editTitle });
                  setEditTitle("");
                  setId(null);
                }
              }}
            >
              Edit
            </Button>
          </Stack>
        </Paper>

        {/* Todo Table */}
        <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
          <Table sx={{ minWidth: 650 }} aria-label="todo table">
            <TableHead>
              <TableRow sx={{ bgcolor: "primary.light" }}>
                <TableCell
                  sx={{ fontWeight: "bold", color: "primary.contrastText" }}
                >
                  Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "bold", color: "primary.contrastText" }}
                >
                  Status
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "bold", color: "primary.contrastText" }}
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((el) => (
                <TableRow key={el.id} hover>
                  <TableCell>
                    {el.completed ? el.title : <del>{el.title}</del>}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={el.completed ? "Completed" : "In Progress"}
                      color={el.completed ? "success" : "warning"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <Button
                        color="error"
                        size="small"
                        variant="outlined"
                        startIcon={<DeleteIcon />}
                        onClick={() => deleteData(el.id)}
                      />
                      <Button
                        color="info"
                        size="small"
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => {
                          setEditTitle(el.title);
                          setId(el.id);
                        }}
                      />
                      <Button
                        color={el.completed ? "info" : "error"}
                        size="small"
                        variant="outlined"
                        onClick={() =>
                          completedData({ id: el.id, completed: el.completed })
                        }
                        startIcon={
                          el.completed ? <TaskAltIcon /> : <HighlightOffIcon />
                        }
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          transition={Bounce}
        />
      </Box>
    </ThemeProvider>
  );
}
