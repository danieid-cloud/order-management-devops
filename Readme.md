### Branches Commands in git

### Moder Way of creating Branches:
    - git switch <branch_name>
    - git switch -c <branch_name>: create + switch

Adding log line history before commiting Readme file:

PS C:\Users\dani_\OneDrive\Desktop\devops\git_Demos\order_management> git log --oneline       
b080692 (HEAD -> feature/US-89934-Add-To-Cart-Function) feat: Added Product Page
f2c30ce docs: added switch statement
bbe9276 docs: Added the branch related commands
811e558 (origin/master, origin/HEAD, master) docs: Added the technical design document
cbcb984 feat: Addded Cart function
34142f2 Modified login and signup functions
6a07c91 Added Login and Signup pages
PS C:\Users\dani_\OneDrive\Desktop\devops\git_Demos\order_management>

### cherr-pick git command
allows to pick commits by Id and push them from release branch to production.
