class User {
    constructor(email, password,name){
        this.email = email;
        this.password = password
        this.name = name;
    }
    get name(){
        return this._name.trim();
    }
    set name(value){
        this._name = value;
    }

    get email(){
        return this._email.toUpperCase();
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc","data sceince")
console.log(hitesh.name);