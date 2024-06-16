import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Route, Routes } from "react-router";
import { Todos } from "./components/Todos";
import { Login } from "./components/Login";
import { CreateTodo } from "./components/CreateTodo";
import { getIsLoadedSelector, getTokenSelector } from "./store/selectors";
import { Header } from "./components/Header";
import { getTodosThunk } from "./store/thunks";
import styles from "./App.module.css";

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(getTokenSelector);
  const isLoaded = useSelector(getIsLoadedSelector);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    if (token && !isLoaded) {
      dispatch(getTodosThunk());
    }
  }, [token, isLoaded, dispatch]);

  return (
    <>
      <Header />
      <div className={styles.content}>
        <Routes>
          <Route path="/" element={token ? <Todos /> : <Login />} />
          <Route path="/todos" element={token ? <Todos /> : <Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create" element={<CreateTodo />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
