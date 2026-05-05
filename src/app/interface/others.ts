export interface Post {
    id: number;
    title: string;
    body: string;
    footer: string;
    imageUrls: string[];
    videoUrl: string;
    date : string;
    numberOfComments: number;
    numberOfLikes: number;
    isLikedByUser: boolean;
    comments: { 
        userId: number; 
        comment: string; 
        date: string 
    }[];
}
