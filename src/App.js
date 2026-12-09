import { Toaster } from "react-hot-toast";
import TaskHeader from "./components/TaskHeader";
import TodoList from "./components/TaskList";

function App() {
  return (
    <div className="planner-shell"><main className="planner-main"><header className="planner-heading"><span className="planner-kicker">PERSONAL WORKSPACE</span><h1>Make room for what matters.</h1><p>A little progress every day. Plan, prioritise and complete your tasks.</p><span className="planner-date">{new Date().toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"long"})}</span></header><div className="planner-board"><TaskHeader />
          <TodoList /></div></main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontSize: "1rem",
          },
        }}
      />
    </div>
  );
}

export default App;
