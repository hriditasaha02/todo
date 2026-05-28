let tasks= [];

document.getElementById("taskform").addEventListener("submit", function(event){

    event.preventDefault();
    
    const taskname = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const priority = document.getElementById("priority").value;
    const comment = document.getElementById("comment").value;
    
    // console.log(taskname);
    // console.log(date);
    // console.log(priority);
    // console.log(comment);

    tasks.push({
        name:taskname,
        date:date,
        priority:priority,
        comment:comment,
    });
    console.log(tasks)
    
    
});
