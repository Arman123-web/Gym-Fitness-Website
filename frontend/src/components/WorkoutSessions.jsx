import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSIONS</h1>
        <p>
          Push your limits with our expert-guided training programs designed to
          build strength, improve endurance, and accelerate your fitness journey.
          From beginner routines to advanced performance workouts – we’ve got it all.
        </p>
        <img src="/img5.jpg" alt="workout" /> 
      </div>

      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Join our high-intensity bootcamps led by certified trainers. Burn fat,
          build muscle, and stay motivated with a dynamic group environment.
        </p>
        <div className="bootcamps">
          <div>
            <h4>Strength & Conditioning Bootcamp</h4>
            <p>
              Improve overall power and mobility with full-body strength
              workouts designed for all fitness levels.
            </p>
          </div>
          <div>
            <h4>Fat Burn HIIT Challenge</h4>
            <p>
              Experience high-intensity interval training that maximizes calorie
              burn and boosts metabolism.
            </p>
          </div>
          <div>
            <h4>Core Stability & Abs Blast</h4>
            <p>
              Focus on core strength, posture, and abdominal development through
              targeted routines.
            </p>
          </div>
          <div>
            <h4>Endurance Boost Cardio Camp</h4>
            <p>
              Improve stamina and cardiovascular performance with fun and
              energetic group sessions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
