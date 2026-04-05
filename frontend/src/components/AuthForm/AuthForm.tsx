import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectIsAuth, selectAuthNotification } from "../../app/selectors";
import { registerUser, loginUser } from "../../app/thunks";
import { Notification } from "../Notification/Notification";
import {
  setAuthNotification,
  setToken,
  setUserName,
  setIsAuth,
} from "../../features/userSlice";
import { useNavigate } from "react-router";
import "./AuthForm.css";

export const AuthForm = () => {
  const dispatch = useAppDispatch();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const notification = useAppSelector(selectAuthNotification);
  const isUserAuth = useAppSelector(selectIsAuth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!notification) return;

    const notify = setTimeout(() => {
      dispatch(setAuthNotification(null));
    }, 3000);

    return () => clearTimeout(notify);
  }, [notification, dispatch]);

  useEffect(() => {
    if (isUserAuth) {
      navigate("/chat");
      return;
    }

    const savedToken = localStorage.getItem("token");
    const savedUsername = localStorage.getItem("username");

    if (savedToken) dispatch(setToken(savedToken));
    if (savedUsername) dispatch(setUserName(savedUsername));
    if (savedToken && savedUsername) dispatch(setIsAuth(true));
  }, [isUserAuth, dispatch, navigate]);

  function changeIsLogin(value: boolean) {
    setPassword("");
    setLogin("");
    setIsLogin(value);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!login.trim() || !password.trim()) {
      dispatch(setAuthNotification("Заполните все поля"));
      return;
    }

    if (isLogin) {
      await dispatch(loginUser({ login, password }));
    } else {
      await dispatch(registerUser({ login, password }));
      changeIsLogin(true);
    }
  };

  return (
    <div className="main">
      <form className="authForm" onSubmit={handleSubmit}>
        <h1 className="title">Глобальный чат</h1>
        <div className="inputContainer">
          <input
            placeholder="Логин"
            type="text"
            value={login}
            onChange={e => setLogin(e.target.value)}
          />
          <input
            placeholder="Пароль"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        {isLogin ? (
          <>
            <button type="submit" className="authBtn">
              Войти
            </button>
            <button type="button" onClick={() => changeIsLogin(false)}>
              Нет аккаунта? Зарегистрируйтесь
            </button>
          </>
        ) : (
          <>
            <button type="submit" className="registerBtn">
              Зарегистрироваться
            </button>
            <button type="button" onClick={() => changeIsLogin(true)}>
              Уже есть аккаунт? Войдите
            </button>
          </>
        )}
      </form>
      {notification !== null && <Notification value={notification} />}
    </div>
  );
};
