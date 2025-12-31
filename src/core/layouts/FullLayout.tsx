import { Outlet } from "react-router";

export default function FullLayout() {
  return (
    <div className='app-container'>
      <header></header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
}
