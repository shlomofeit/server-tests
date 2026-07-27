import { ObjectId } from "mongodb";
import { mock } from "node:test";

export const mockUsers = [
    {
        id: new ObjectId(),
        username: "Shlomo",
        password = 770770,
        age: 29
    }
];

const mockUsersRepository = usersRepository = {
    find: (filter) => mockUsers.filter(user => {
        for (const [key, value] of Object.entries(filter))
            {if (!user[key] === value) return false;}
    return true}),

    findById: (id) => {
        const user = mockUsers.find(user => user._id === new ObjectId(id));
        user.id = user._id.toString();
        delete user._id;
        return user
    },

    findByUsername: (username) => {
        const user = mockUsers.find(user => user.username === username);
        user.id = user._id.toString();
        delete user._id;
        return user
    },

    create: mock.fn((user) => {
        const newUser = {_id: new ObjectId(), ...user};
        mockUsers.push(newUser)
        return newUser._id.toString();
    })
}

export default mockUsersRepository;