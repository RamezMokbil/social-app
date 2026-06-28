# GoRest Social App

A simple social media feed app built with React Native and Expo. It fetches posts and comments from the [GoRest API](https://gorest.co.in/).

## Features

- Browse a feed of posts with user names and avatars
- Tap a post to see its full content and comments
- Pull-to-refresh on the home screen
- Loading and error states

## Screenshots

### Home Screen — Posts Feed
![alt text](image-1.png)

### Post Details — Full Post & Comments
![alt text](image.png)
## Tech Stack

- **React Native** with **Expo** (blank-typescript template)
- **TypeScript** for type safety
- **React Navigation** (native stack) for screen navigation
- **GoRest API** for posts, users, and comments data
- **ui-avatars.com** for generating user avatars from names

## Project Structure

```
social-app/
├── App.tsx                          # Navigation setup
├── src/
│   ├── api.ts                       # API calls (fetch posts, users, comments)
│   ├── types.ts                     # TypeScript interfaces
│   ├── screens/
│   │   ├── HomeScreen.tsx           # Posts feed screen
│   │   └── PostDetailsScreen.tsx    # Post detail + comments screen
│   └── components/
│       ├── PostCard.tsx             # Post card component
│       └── CommentCard.tsx          # Comment card component
```

## How It Works

1. **HomeScreen** fetches posts from `/public/v2/posts`, then fetches user details for each unique `user_id` to get names. Posts are displayed in a FlatList.
2. When you tap a post, the app navigates to **PostDetailsScreen** and passes the post data as a navigation parameter.
3. **PostDetailsScreen** fetches comments from `/public/v2/posts/{id}/comments` and displays them below the full post.
4. Avatars are generated using ui-avatars.com since the GoRest API doesn't provide avatar images.

## How to Run

1. Make sure you have Node.js and Expo CLI installed
2. Clone this repo
3. Install dependencies:
   ```bash
   cd social-app
   npm install
   ```
4. Start the dev server:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go on your phone

## API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `GET /public/v2/posts` | Fetch all posts |
| `GET /public/v2/users/{id}` | Fetch user details (name) |
| `GET /public/v2/posts/{id}/comments` | Fetch comments for a post |

## Dependencies

- `@react-navigation/native` — navigation container
- `@react-navigation/native-stack` — stack navigator for screen transitions
- `react-native-screens` — native screen optimization
- `react-native-safe-area-context` — safe area handling

## Time Spent

_~4 hours_
