//app/projet/projetDisplay.tsx

/*
qui utilise ./projetModelData.ts
*/

// app/projet/projetDisplay.tsx

import React from "react";
import { project, Project } from "./projetModelData";

const ProjectDisplay: React.FC = () => {
  const {
    generalInformation,
    proposedSolution,
    targetAndMarket,
    objectivesAndResults,
    projectScope,
    organizationAndStakeholders,
    planning,
    budget,
    requiredResources,
    risksAndMeasures,
  } = project;

  return (
    <div
      className="project-display"
      style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}
    >
      <h1
        style={{
          fontSize: "2rem",
          borderBottom: "2px solid #333",
          paddingBottom: "0.5rem",
        }}
      >
        {generalInformation.projectName}
      </h1>

      {/* 1. Informations générales */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          1. Informations générales
        </h2>
        <p>
          <strong>Date :</strong> {generalInformation.date}
        </p>
        <p>
          <strong>Porteur de projet :</strong>{" "}
          {generalInformation.projectLeader.name}
        </p>
        <p>
          <strong>Problématique :</strong> {generalInformation.problem}
        </p>
        <p>
          <strong>Objectif stratégique :</strong>{" "}
          {generalInformation.strategicObjective}
        </p>
        <p>
          <strong>Description :</strong> {generalInformation.description}
        </p>
      </section>

      {/* 2. La Solution Proposée */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          2. La Solution Proposée
        </h2>
        <p>
          <strong>Pitch :</strong> {proposedSolution.pitch}
        </p>
        <p>
          <strong>Proposition de valeur :</strong>
        </p>
        <ul>
          {proposedSolution.valueProposition.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>Fonctionnalités principales :</strong>
        </p>
        <ul>
          {proposedSolution.mainFeatures.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </section>

      {/* 3. Cible et Marché */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          3. Cible et Marché
        </h2>
        <p>
          <strong>Personas :</strong>
        </p>
        <ul>
          {targetAndMarket.users.personas.map((persona, index) => (
            <li key={index}>
              {persona.name} ({persona.age} ans) – {persona.role} – Besoin :{" "}
              {persona.needs}
            </li>
          ))}
        </ul>
        <p>
          <strong>Marché :</strong>
        </p>
        <ul>
          <li>
            <strong>Volume :</strong> {targetAndMarket.market.volume}
          </li>
          <li>
            <strong>Tendances :</strong> {targetAndMarket.market.trends}
          </li>
          <li>
            <strong>Concurrence :</strong> {targetAndMarket.market.competition}
          </li>
          <li>
            <strong>Positionnement :</strong>{" "}
            {targetAndMarket.market.positioning}
          </li>
        </ul>
      </section>

      {/* 4. Objectifs et Résultats attendus */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          4. Objectifs et Résultats attendus
        </h2>
        <p>
          <strong>Objectif général (SMART) :</strong>{" "}
          {objectivesAndResults.generalObjective}
        </p>
        <p>
          <strong>Objectifs spécifiques :</strong>
        </p>
        <ul>
          {objectivesAndResults.specificObjectives.map((obj, index) => (
            <li key={index}>{obj}</li>
          ))}
        </ul>
        <p>
          <strong>Principaux livrables :</strong>
        </p>
        <ul>
          {objectivesAndResults.mainDeliverables.map((deliverable, index) => (
            <li key={index}>{deliverable}</li>
          ))}
        </ul>
        <p>
          <strong>KPIs :</strong>
        </p>
        <ul>
          {objectivesAndResults.successCriteria.KPIs.map((kpi, index) => (
            <li key={index}>{kpi}</li>
          ))}
        </ul>
      </section>

      {/* 5. Portée du projet */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          5. Portée du projet (Scope)
        </h2>
        <p>
          <strong>Inclus :</strong>
        </p>
        <ul>
          {projectScope.included.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>Exclu :</strong>
        </p>
        <ul>
          {projectScope.excluded.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>Hypothèses :</strong>
        </p>
        <ul>
          {projectScope.hypotheses.map((hyp, index) => (
            <li key={index}>{hyp}</li>
          ))}
        </ul>
        <p>
          <strong>Contraintes :</strong>
        </p>
        <ul>
          {projectScope.constraints.map((constraint, index) => (
            <li key={index}>{constraint}</li>
          ))}
        </ul>
      </section>

      {/* 6. Organisation et Parties Prenantes */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          6. Organisation et Parties Prenantes
        </h2>
        <p>
          <strong>Sponsor :</strong> {organizationAndStakeholders.sponsor}
        </p>
        <p>
          <strong>Chef de projet :</strong>{" "}
          {organizationAndStakeholders.projectManager}
        </p>
        <p>
          <strong>Équipe projet :</strong>
        </p>
        <ul>
          {organizationAndStakeholders.projectTeam.map((member, index) => (
            <li key={index}>
              {member.count} {member.role}
            </li>
          ))}
        </ul>
        <p>
          <strong>Parties prenantes clés :</strong>
        </p>
        <ul>
          {organizationAndStakeholders.keyStakeholders.map(
            (stakeholder, index) => (
              <li key={index}>{stakeholder}</li>
            ),
          )}
        </ul>
      </section>

      {/* 7. Planning */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>7. Planning</h2>
        <p>
          <strong>Durée :</strong> Du {planning.duration.start} au{" "}
          {planning.duration.end}
        </p>
        <p>
          <strong>Phases et jalons :</strong>
        </p>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr style={{ background: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Phase
              </th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Durée
              </th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Jalon
              </th>
            </tr>
          </thead>
          <tbody>
            {planning.phasesAndMilestones.map((phase, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {phase.phase}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {phase.duration}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {phase.milestone}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* 8. Budget */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>8. Budget</h2>
        <p>
          <strong>Total estimé :</strong> {budget.totalEstimated}
        </p>
        <p>
          <strong>Répartition des coûts :</strong>
        </p>
        <ul>
          <li>
            Véhicules électriques : {budget.costBreakdown.electricVehicles}
          </li>
          <li>
            Développement logiciel : {budget.costBreakdown.softwareDevelopment}
          </li>
          <li>Formation : {budget.costBreakdown.training}</li>
          <li>Communication : {budget.costBreakdown.communication}</li>
        </ul>
        <p>
          <strong>Sources de financement :</strong>
        </p>
        <ul>
          <li>Subventions : {budget.fundingSources.subsidies}</li>
          <li>Budget interne : {budget.fundingSources.internalBudget}</li>
        </ul>
      </section>

      {/* 9. Ressources nécessaires */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          9. Ressources nécessaires
        </h2>
        <p>
          <strong>Ressources humaines :</strong>
        </p>
        <ul>
          {requiredResources.human.map((res, index) => (
            <li key={index}>
              {res.etp} ETP {res.role} {res.duration ? `(${res.duration})` : ""}
            </li>
          ))}
        </ul>
        <p>
          <strong>Ressources techniques / matérielles :</strong>
        </p>
        <ul>
          {requiredResources.technical.map((tech, index) => (
            <li key={index}>{tech}</li>
          ))}
        </ul>
        <p>
          <strong>Formations nécessaires :</strong>
        </p>
        <ul>
          {requiredResources.training.map((training, index) => (
            <li key={index}>{training}</li>
          ))}
        </ul>
      </section>

      {/* 10. Risques et Mesures */}
      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#2c3e50" }}>
          10. Risques et Mesures
        </h2>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr style={{ background: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Risque
              </th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Impact
              </th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Probabilité
              </th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Mesure d’atténuation
              </th>
            </tr>
          </thead>
          <tbody>
            {risksAndMeasures.map((risk, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {risk.risk}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {risk.impact}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {risk.probability}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {risk.mitigationMeasure}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default ProjectDisplay;
