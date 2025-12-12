// Update model
// This can be used for future database integration

export class Update {
  constructor(data) {
    this.task_description = data.task_description;
    this.todays_update = data.todays_update;
    this.previous_updates = data.previous_updates || [];
    this.analysis = data.analysis || null;
    this.created_at = data.created_at || new Date();
    this.id = data.id || null;
  }

  toJSON() {
    return {
      id: this.id,
      task_description: this.task_description,
      todays_update: this.todays_update,
      previous_updates: this.previous_updates,
      analysis: this.analysis,
      created_at: this.created_at,
    };
  }
}

export default Update;

