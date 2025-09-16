/*Faça um programa que calcule e imprima o salário a ser transferido para um funcionário
Para ralizar o calculo receba o valor bruto do salário e o adicional dos beneficios 

// O salário ao ser transferido é calculado da seguinte forma:

valor bruto do salário - percentual de imposto mediante a faixa salarial  + adicional dos beneficios 

Para calcular o percentual de impostos segue as aliquotas 

R$ 0 a R$ 1100 - 5%
R$ 1100 a  2500 - 10%
Maior que R$ 2500 - 15% 
*/


const {CalculoAliquota, getsBeneficio, print} = require('./funcoes_auxiliares03')

print(CalculoAliquota(2000,250)) 

print(CalculoAliquota(3000,250))
