The goal of this coding exam is to quickly get you off the ground with **Dynamic Styling Using Styled Components**.

### Refer to the image below:

<br/>
<div style="text-align: center;">
    <img src="https://assets.ccbp.in/frontend/content/react-js/text-editor-md-output-v2.png" alt="text-editor-output" style="max-width:70%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>
<br/>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm start`
</details>

### Completion Instructions

<details>
<summary>Functionalities added</summary>
<br/>


- Initially, **#f1f5f9** color is applied to all the three **bold icon**, **italic icon**, **underline icon** buttons

  **When the Bold Icon **B** button is clicked,

  - It will change to an active state by applying the **#faff00** color to itself
  - The **bold** font-weight is applied to the text in the HTML textarea element
  - If the **bold icon** button is already in the active state,
    - The respective button should become inactive by applying **#f1f5f9** color to it
    - The **normal** font-weight is applied to the text in the HTML textarea element
    - Example of Normal text: 
            Hello , How are You ?
    - Example of Bold text: 
            𝐇𝐞𝐥𝐥𝐨 , 𝐇𝐨𝐰 𝐚𝐫𝐞 𝐘𝐨𝐮 ?

  **When the **Italic Icon** **i** button is clicked,

  - It will change to an active state by applying the **#faff00** color to itself
  - The **italic** font-style is applied to the text in the HTML textarea element
  - If the **italic icon** button is already in the active state,
    - The respective button should be inactive by applying **#f1f5f9** color
    - The **normal** font-style is applied to the text in the HTML textarea element
    - Example of Normal text: 
            Hello , How are You ?
    - Example of Italic text: 
            𝐻𝘦𝑙𝘭𝑜 , 𝐻𝘰𝑤 𝑎𝘳𝑒 𝑌𝘰𝑢 ? ?

 **When the **Underline Icon** **U** button is clicked,

  - It will change to an active state by applying the **#faff00** color
  - The **underline** text-decoration is applied to the text in the HTML textarea element
  - If the **underline icon** button is already in the active state,
    - The respective button should be inactive by applying **#f1f5f9** color
    - The **normal** text-decoration is applied to the text in the HTML textarea element
    - Example of Underlined text: 
            Hello , How are You ?
    - Example of Bold text: 
            H̲e̲l̲l̲o̲ ̲,̲ ̲H̲o̲w̲ ̲a̲r̲e̲ ̲Y̲o̲u̲ ?
      
- More than one button can be active at a time and more than one style can be applied to the text in the HTML textarea element

  </details>

