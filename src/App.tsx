import { Route, Switch } from "wouter";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Channel27 from "./pages/Channel27";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/projects" component={Projects} />
          <Route path="/contact" component={Contact} />
          <Route path="/channel-27" component={Channel27} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
  );
}
