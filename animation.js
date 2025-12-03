let color_list = ["red" , "orange" , "yellow" , "green" , "blue" , "indigo" , "violet"];
let interval_id;
function make_name_rainbow(name_input,color_offset)
{
    let name_input_result = "";
    let name_color;
    for(var i = 0; i < name_input.length; i ++)
    {
        name_color = color_list[(i + color_offset) % color_list.length];
        name_input_result = name_input_result + `<span style = "color:${name_color}">${name_input[i]}</span>`;
    }
    return name_input_result;
}

    let name_input = document.getElementById("teacher_name").innerText;
    let color_offset = 0; // To rotate colors in the name_input
    if(interval_id)
        clearInterval(interval_id); // To clear the animation everytime the user opens the website to restart the animation
    let name_input_result = make_name_rainbow(name_input);
    // setTimeout(make_name_rainbow,200);
    interval_id = setInterval(function()
                                {
                                name_input_result = make_name_rainbow(name_input,color_offset);
                                document.getElementById("teacher_name").innerHTML = name_input_result;
                                color_offset++;
                                },200);
