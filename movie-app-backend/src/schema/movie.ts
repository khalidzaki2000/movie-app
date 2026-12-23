const typeDef = `
    type Feedback {
        user: String,
        rating: Int,
        userFeedBack: String
    }
    input InputFeedback {
        user: String,
        rating: Int,
        userFeedBack: String
    }
    type DeleteResponse {
        response: Boolean
    }
    type response {
        id: String
        movieName: String
    }
        type Movie{
        id: ID!
        movieName: String!
        releaseDate: String!
        duration: Float!
        actors: [String!]!
        averageRating: Float
        user:String!
        feedBack: [Feedback]
    }

    extend type Mutation {
        ADD(
            movieName: String!
            releaseDate: String
            duration: Float!
            actors: [String!]!
            user: String!
        ): response!

        Update(
            id: String!
            feedBack: [InputFeedback]!
        ): response!

        Delete(id: String!): DeleteResponse
    }


    extend type Query{
        getAllSortedMovies(type: String): [Movie!]!
        getMovie(id: String): Movie!
    }
    
        `;
export default typeDef;
