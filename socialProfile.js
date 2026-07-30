const read = require ("readline-sync")

const profile={
        name: "Prakriti Subedi",
        email: "abc@gmail.com",
        numberOfLikes: 100,
        comments: ["x", "y", "z"],
        bookmark: false,
        "friendsName": ["Rita", "sita"]
    };

function like(){
    this.numberOfLikes +=1;
    return this.numberOfLikes;
}

function editProfile(newName, newEmail){
    this.name = newName;
    this.email = newEmail;
}

function addComment(comment){
    this.comments.push(comment);
}

function removeComment(comment){
    this.comments= this.comments.filter((c) => c !== comment);
}

function addFriend(friendName) {
    friendsName.push(friendName);
  }

  function removeFriend(friendName){
    this.friendsName.filter((name) => name!== friendname);
  }

function bookmark(){
    this.bookmarks=!this.bookmarks;
    return this.bookmarks;
}

profile.like();
profile.editProfile("Rama", "rama@gmail.com");
profile.addComment("Rama is pretty");
profile.addFriend("Nitu");
profile.bookmark();
