function calculateLoan(){
    loanAmountValue = document.getElementById("loan-amount").value;
    
    interestRateValue = document.getElementById("interest-rate").value;

    monthsToPayValue = document.getElementById("m-t-pay").value;

    interest = (loanAmountValue * (interestRateValue * 0.01)) / monthsToPayValue;

    monthlyPaymnet = (loanAmountValue / monthsToPayValue + interest).toFixed(2);

    document.getElementById("payment").innerHTML = `Monthly Payment: ${monthlyPaymnet}`
}