async function getUsers(){
            try{
                const response = await fetch('http://localhost:3000/users');
                console.log(response);
                const users = await response.json();


                const list = document.getElementById('userList');
                list.innerHTML = "";

                users.forEach( user => {
                    const li = document.createElement('li');
                    li.textContent = `${user.name}(${user.age})`;
                    list.appendChild(li);
                    
                });

            }catch(err){
                console.log("error:",err.message);
            }
        }

        async function addUser() {
            try{
                
                const name = document.getElementById('name').value;
                const age = document.getElementById('age').value;

                await fetch("http://localhost:3000/users",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body: JSON.stringify({name,age})
                });

                document.getElementById("name").value = "";
                document.getElementById("age").value = "";

                getUsers();

            }catch(err){
                console.log("error: ",err.message);
            }
            
        }

        async function deleteUser(){
            try{
                const dname = document.getElementById("delname").value;

                await fetch('http://localhost:3000/users',{
                    method:"DELETE",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({dname})

                });
                document.getElementById("delname").value = "";

                getUsers();


                }catch(err){
                    console.log('error: ',err.message);
                }
            }

            async function updateUser(){
                try{
                    const userto = document.getElementById('userto').value;
                    const upname = document.getElementById('upname').value;
                    const upage = document.getElementById('upage').value;

                    await fetch('http://localhost:3000/users',{
                        method:"PUT",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify({userto,upname,upage})
                    });
                    document.getElementById('userto').value = "";
                    document.getElementById('upname').value= "";
                    document.getElementById('upage').value= "";

                    getUsers();
                }catch(err){
                   console.log(err.message)
                }
            }


        