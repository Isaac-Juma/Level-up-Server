class DailySystem 
{
    
    constructor(Goal, Reminder, Deadline) {
        this.Goal = Goal,
        this.Reminder = Reminder,
        this.Deadline = Deadline
    };

    createGoals () 
    {
        return (`Goal: ${this.Goal}`)
    };

    createDailyReminder () 
    {
        return `Time: ${this.Reminder}`
    };

    Deadline () 
    {
        return (`DeadLine: ${this.Deadline}`)
    };
};