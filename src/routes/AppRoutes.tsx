import { Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";

// Views
import ClickCounterView from "../views/ClickCounterView";
import GeometryExplorer from "../views/GeometryExplorer";
import HomePage from "../views/HomePage";
import LayoutsView from "../views/LayoutsView";
import PasswordValidatorView from "../views/PasswordValidatorView";
import SettingsView from "../views/SettingsView";
import SpeechDemoView from "../views/SpeechDemoView";
import TablasMul from "../views/TablasMul";
import ThreeDemoView from "../views/ThreeDemoView";
import TodoListView from "../views/TodoListView";
import UnitConverterView from "../views/UnitConverterView";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="three" element={<ThreeDemoView />} />
        <Route path="layouts" element={<LayoutsView />} />
        <Route path="tts" element={<SpeechDemoView />} />
        <Route path="three_2" element={<GeometryExplorer />} />
        <Route path="settings" element={<SettingsView />} />
        <Route path="tablas" element={<TablasMul />} />
        <Route path="converter" element={<UnitConverterView />} />
        <Route path="password-validator" element={<PasswordValidatorView />} />
        <Route path="counter" element={<ClickCounterView />} />
        <Route path="todo-list" element={<TodoListView />} />
      </Route>
    </Routes>
  );
}
