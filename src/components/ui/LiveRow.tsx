import type { LiveProject } from "@/data/types";

/** One in-progress project: client, discipline, progress bar and ship date. */
export function LiveRow({ project }: { project: LiveProject }) {
  return (
    <div className="live_row">
      <div className="live_col is-left">
        <h3 className="live_client">{project.client}</h3>
      </div>
      <div className="live_col is-right">
        <div className="live_discipline">{project.discipline}</div>
        <div className="live_progress-wrap">
          <div className="live_progress">
            <div className="live_progress-meta-wrap">
              <div className="live_progress-meta">{project.progress}</div>
              <div className="live_progress-meta">
                {project.crew}
                {project.crewTrailingBreak && <br />}
              </div>
            </div>
            <div className="live_track">
              <div data-live-bar="1" className={`live_bar is-progress-${project.bar}`} />
            </div>
          </div>
        </div>
        <div className="live_ships">{project.ships}</div>
      </div>
    </div>
  );
}
