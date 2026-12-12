const display=document.getElementById("display");let expression="";
function updateDisplay(){display.value=expression||"0";}
function appendValue(value){
if(value==="%"){const match=expression.match(/(\d+(?:\.\d+)?)$/);if(match){expression=expression.slice(0,-match[1].length)+String(Number(match[1])/100);updateDisplay();}return;}
if(value==="."){const current=expression.split(/[+\-*/]/).pop();if(current.includes("."))return;if(!current)expression+="0";}
if("+-*/".includes(value)){if(!expression&&value!=="-")return;if(/[+\-*/]$/.test(expression))expression=expression.slice(0,-1);}
expression+=value;updateDisplay();}
function clearDisplay(){expression="";updateDisplay();}
function deleteLast(){expression=expression.slice(0,-1);updateDisplay();}
function calculate(){if(!expression||!/^[0-9+\-*/.() ]+$/.test(expression))return;try{const result=Function('"use strict";return ('+expression+')')();expression=Number.isFinite(result)?String(Number(result.toFixed(10))):"Error";}catch{expression="Error";}updateDisplay();}
