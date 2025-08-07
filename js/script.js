
document.getElementById('reportForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get the form data
    const date = document.getElementById('date').value;
    const taskName = document.getElementById('taskName').value;
    const progress = document.getElementById('progress').value;
    const attendance = document.getElementById('attendance').value;
    const materials = document.getElementById('materials').value;
    const issues = document.getElementById('issues').value;

    // Generate the report output
    const reportOutput = `
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Task Name:</strong> ${taskName}</p>
        <p><strong>Progress:</strong> ${progress}%</p>
        <p><strong>Labor Attendance:</strong> ${attendance}</p>
        <p><strong>Materials Used:</strong> ${materials}</p>
        <p><strong>Issues Encountered:</strong> ${issues}</p>
    `;

    // Show the generated report
    document.getElementById('output').innerHTML = reportOutput;
    document.getElementById('reportOutput').style.display = 'block';
});
