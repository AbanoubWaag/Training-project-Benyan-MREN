import { NavLink } from "react-router-dom";
import { useDraft } from "../../../context/DraftContext";
import styles from "./Sidebar.module.css";

const links = [
  { icon: "fa-chart-line", title: "Status", path: "/" },
  { icon: "fa-users", title: "User Management", path: "/users", section: "users" },
  { icon: "fa-diagram-project", title: "Project Management", path: "/projects", section: "projects" },
  { icon: "fa-code", title: "Developers Management", path: "/developers", section: "developers" },
  { icon: "fa-newspaper", title: "CMS", path: "/cms" },
  { icon: "fa-message", title: "Live Chat", path: "/chat" },
];

function Sidebar() {
  const { drafts, typingEmail } = useDraft();

  return (
    <aside className={styles.sidebar}>
      <div>Dashboard</div>
      <nav>
        {links.map((link, index) => (
          <NavLink to={link.path} key={index} className={styles.navItem}>
            <i className={`fa-solid ${link.icon}`}></i>
            <span>{link.title}</span>
            {link.section && typingEmail?.[link.section] && (
              <i className={`fa-solid fa-keyboard ${styles.typingIcon}`}></i>
            )}
            {link.section && drafts?.[link.section] && (
              <span className={styles.badge}>Draft</span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
