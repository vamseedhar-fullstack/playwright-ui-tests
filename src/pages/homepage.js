export class Homepage {
    constructor(page){
        this.page = page;
        this.firstname = page.getByPlaceholder("First name");
        this.lastname = page.getByPlaceholder("Last name");
        this.email = page.getByPlaceholder("Email");
        this.password = page.getByTestId("input-pass");
        this.confirmpassword = page.getByRole("textbox", {name:"Confirm password"});
        this.checkterms = page.getByTestId('chk-terms');
        this.submitbtn = page.getByRole("button", {name:"Create Account"});
        this.latebtn = page.locator("#late-checkbox");
        this.formmessage = page.getByTestId("signup-msg");
    }

    async gotopage(){
       await this.page.goto("http://127.0.0.1:5500/testpage.html");
    }

    async fillform(
        firstnamedata,
        lastnamedata,
        emaildata,
        password,
        confirmpassworddata,
    ){
       await this.firstname.fill(firstnamedata);
       await this.lastname.fill(lastnamedata);
       await this.email.fill(emaildata);
       await this.password.fill(password);
       await this.confirmpassword.fill(confirmpassworddata);
       await this.checkterms.click();
      
    }

    async submitform(){
         await this.submitbtn.click();
       const waitbtn = await this.page.waitForSelector("#late-checkbox", {visible:true});
       await waitbtn.click();
    }
}