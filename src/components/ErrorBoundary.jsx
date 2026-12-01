import { Component } from "react";

// Ошибка на одной странице не должна оставлять пустой белый экран.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error("Ошибка страницы:", error);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container">
        <h1>Не удалось открыть страницу</h1>
        <p>Попробуйте обновить страницу или вернуться на главную.</p>
        <p>
          <button className="hero-btn" onClick={() => window.location.reload()}>Обновить</button>
        </p>
      </div>
    );
  }
}
