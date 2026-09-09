import "./combatFadeIn.css";
import "./combat.css";
import CombatContent from "./combatTextContent.tsx";
import TopNav from "../home/topNav";
import Header from "../home/header.tsx";

function Combat() {
  return (
    <>
    <Header />
    <div className="page-enter">
      <div className="combat-page">

        <div className="combat-background">
          <div className="combat-grid combat-grid-back" />
          <div className="combat-grid combat-grid-flow" />
        </div>

        <div className="combat-panel">
        <CombatContent />
        </div>

      </div>
    </div>
    </>
  );
}

export default Combat;