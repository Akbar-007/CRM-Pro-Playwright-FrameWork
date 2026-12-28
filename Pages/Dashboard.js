
class DashboardPage {

    constructor(page) {
        this.page = page;
         this.userName=page.locator('//input[@id="identifier"]')
         this.passWord=page.locator('//input[@type="password"]')
         this.pwVfyBtn=page.locator('//button[@aria-label="Show password"]')
         this.signIn=page.locator('//button[@type="submit"]')
         this.dashboardHeading = page.getByRole('heading',{name:'Dashboard',exact:true}) 
         this.leadsCard = page.getByText('Total leads', { exact: true });
         this.searchBtn = page.getByRole('button', { name: 'Search leads, staff, follow-ups…', exact: true });
         this.searchInput = page.getByPlaceholder('Search by name, phone, email, service or location…', { exact: true });
       
    }

    async accessWebPage(){
       await this.page.goto('https://crm.techiesmagnifier.com/login')
    }
    async details(username,password){
       await this.userName.fill(username)
       await this.passWord.fill(password)
       await this.pwVfyBtn.click()
       await this.signIn.click()
    }
    async search(value){
       await this.searchBtn.click()
       await this.searchInput.fill(value)
   }

}
module.exports = DashboardPage;