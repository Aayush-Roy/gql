const data = {
    authors: [
        {
            id: "1",
            name: "J.K. Rowling"
        },
        {
            id: "2",
            name: "George R.R. Martin"
        }
    ],
    books: [
        {
            id: "101",
            title: "Harry Potter and the Sorcerer's Stone",
            publishedYear: 1997,
            authorId: "1"
        },
        {
            id: "102",
            title: "A Game of Thrones",
            publishedYear: 1996,
            authorId: "2"
        }
    ]
};
export default data;
export const resolvers = {
    Author: {
        books: (parent) => {
            return data.books.filter(book => book.authorId === parent.id);
        }
    },
    Query: {
        authors: () => {
            return data.authors;
        },
        books: () => {
            return data.books;
        }
    },
    Mutation: {
        addBook: (parent, args, context, info) => {
            console.log(args);
            const newBook = { ...args, id: data.books.length + 1 };
            data.books.push(newBook);
            return newBook;
        }
    }
};
