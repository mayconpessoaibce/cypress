
class AberturaContaElements{


clicarCookies(){
    return cy.get("#onetrust-accept-btn-handler").click()
}
clicarBrnAbraSuaConta(){
    cy.get('button[title="Abra sua conta"]').filter(':visible').first().scrollIntoView().click({force:true})
}
campoNome(){

    cy.get("#nome").type("Bruno Anderson Bernardo Teixeira")
}
campoCelular(){
    cy.get("#celular").type("(95) 3761-9067")

}
campoEmail(){
    cy.get("#email").type("brunoandersonteixeira@novaequipem.com.br")

}
campoCpf(){
    cy.get("#cpf").type("306.708.023-87")

}
campoDataNascimento(){
    cy.get("#dataNascimento").type("26/10/1998")

}
checkboxTermo(){

    cy.xpath("//label[@class='form-label-check fs-14 lh-17']").click()
}
btnCadastrar(){
    cy.get('button[title="Cadastrar"]').filter(':visible').first().scrollIntoView().click({force:true});

}
}

export default new AberturaContaElements();
