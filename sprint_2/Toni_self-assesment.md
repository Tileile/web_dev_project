# Self-Assessment  of Code

### Frontend

<br><br>
<br><br>

# Login page component

## Strengths:

- State Management: The useReducer hook is appropriately used to manage complex state transitions, making the logic scalable and maintainable.

- Type Safety: The use of TypeScript interfaces (State, Action, and LoginProps) ensures strong type-checking, reducing runtime errors.

- User Feedback: The implementation of error handling via the SET_ERROR and RESET_ERROR actions provides a clear way to guide the user when input validation fails.

- Reusability: By extracting LoginForm, the code promotes modularity and potential reuse of form components. 

## Improvements:

- Error Display: implementing an explicit mechanism to display state.error in the UI for better user feedback.

- Database connection and response handling

```js
//LoginPage.tsx 

interface LoginProps {
  setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

interface State {
  username: string;
  password: string;
  error: string;
}

type Action =
  | { type: 'SET_USERNAME'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'RESET_ERROR' };

const initialState: State = {
  username: '',
  password: '',
  error: '',
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_USERNAME':
      return { ...state, username: action.payload };
    case 'SET_PASSWORD':
      return { ...state, password: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET_ERROR':
      return { ...state, error: '' };
    default:
      return state;
  }
};

const Login: React.FC<LoginProps> = ({ setLoggedIn }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!state.username || !state.password) {
      dispatch({ type: 'SET_ERROR', payload: 'Please fill in both fields' });
      return;
    }

    dispatch({ type: 'RESET_ERROR' });
    console.log('Login successful');

    setLoggedIn(true);
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-accent-bg p-6 rounded-lg shadow-lg">
        <h2 className="text-center mb-8 bold text-black text-xl">Login</h2>
        <LoginForm
          username={state.username}
          password={state.password}
          error={state.error}
          setUsername={(value) => dispatch({ type: 'SET_USERNAME', payload: value })}
          setPassword={(value) => dispatch({ type: 'SET_PASSWORD', payload: value })}
          handleSubmit={handleSubmit}
          navigate={navigate}
        />
      </div>
    </div>
  );
};
```
<br><br>

# Login form component

## Strengths:

- Clear Props Usage: Props are well-defined using the LoginFormProps interface, ensuring type safety and predictable component behavior.

- Separation of Concerns: The LoginForm component focuses on rendering the UI, maintaining a clean separation from the parent component's state management logic.

- Reusable UI: The form design and event handlers (like setUsername, setPassword, and handleSubmit) enhance reusability across different parts of the app.

- User Feedback: The conditional rendering of error provides clear feedback when -validation fails.

## Improvments:

-Avoid Hardcoding Values: Use a theme or constants for colors and spacing to ensure consistency across the app.


```js
// LoginForm.tsx

interface LoginFormProps {
  username: string;
  password: string;
  error: string;
  setUsername: (value: string) => void;
  setPassword: (value: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  navigate: NavigateFunction;
}

const LoginForm: React.FC<LoginFormProps> = ({
  username,
  password,
  error,
  setUsername,
  setPassword,
  handleSubmit,
  navigate,
}) => {
  return (
    <div>
      <form className="px-8" onSubmit={handleSubmit}>
        <div className="bold mb-8 flex flex-col">
          <label className="text-black">Username</label>
          <input
            className="w-full h-[2rem] rounded-lg items-center"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />
        </div>
        <div className="bold mb-8 flex flex-col">
          <label className="text-black">Password</label>
          <input
            className="w-full h-[2rem] rounded-lg items-center"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        {error && <div>{error}</div>}
        <button
          className="
          w-3/4 mx-auto mt-4 text-white 
          rounded-lg mt-2 p-2 flex flex-col items-center
          hover:bg-dark-green bg-light-green shadow-md font-bold
        "
          type="submit"
        >
          Login
        </button>
      </form>
      <button
        className="
          w-full sm:w-1/2 mx-auto mt-4 
          text-white rounded-lg p-2 flex flex-col 
          items-center bg-gray-400
          hover:bg-gray-600 shadow-md shadow-gray-300 font-bold
        "
        onClick={() => navigate("/")}
      >
        Cancel
      </button>
    </div>
  );
};

```
<br><br>

# Listing component

## Strengths:

- Dynamic Content Handling: The component dynamically fetches listing data using useParams and updates state efficiently with useState.
- Image Carousel: The image navigation logic (nextImage and prevImage) is concise and ensures cyclic behavior for the carousel.
- Clean Layout: The structure separates content into clearly defined sections for images, descriptions, and seller information, enhancing readability.
- Type Safety: The Item interface ensures robust type-checking for the listing state and its related data.
- User Interaction: The component includes multiple interaction options like navigation buttons and dot indicators for the carousel, improving UX.

## Improvements:

- Error Handling: Add error handling for the fetchListing function to manage scenarios where the listing is not found or there’s a fetch error.
- Data Source: Replace MockItemData with a proper API call for real-world data fetching.
- Responsive Design: Enhance button visibility and interactions on smaller screens by making navigation buttons accessible across all device sizes.
- Performance Optimization: Use useMemo to memoize derived data (e.g., carousel dot generation) for better performance.
```js

// Listing.tsx

interface Item {
    id: number;
    title: string;
    location: string;
    description: string;
    seller: string;
    price?: number;
    image: string[];
    date: Date;
}

const Listing: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const { id } = useParams();
    const [listing, setListing] = useState<Item | null>(null)


    useEffect(() => {
        const fetchListing = async () => {
            const selectedListing = await MockItemData.find((item: Item) => item.id === Number(id));

            if (selectedListing) {
                setListing((selectedListing));

            }
        };

        fetchListing();
    }, [id]);

    const nextImage = () => {
        setCurrentIndex((prevIndex) => (listing?.image ? (prevIndex + 1) % listing.image.length : prevIndex));
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (listing?.image ? (prevIndex - 1 + listing.image.length) % listing.image.length : prevIndex));
    };

    return (
        <div className="container mx-auto p-5 mt-10 mb-10 justify-center max-w-fit max-h-fit bg-main-bg rounded-2xl">
            {listing && (
                <div className="relative">
                    <h1 className="text-center w-full font-bold p-6">{listing.title}</h1>
                    <section className="relative flex h-full w-full shadow">
                        <button
                            onClick={prevImage}
                            className="absolute left-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:left-10 hidden sm:block justify-center"
                        >
                            ←
                        </button>

                        <img
                            src={listing.image[currentIndex]}
                            alt={listing.title}
                            className=" object-contain object-center cursor-pointer mx-auto"
                        />

                        <button
                            onClick={nextImage}
                            className="absolute right-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:right-10 hidden sm:block justify-center"
                        >
                            →
                        </button>
                    </section>

                    <div className="flex justify-center space-x-2 mt-4">
                        {listing.image.map((_, index) => (
                            <div
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-blue-500" : "bg-gray-300"}`}>
                            </div>
                        ))}
                    </div>

                    <section className="flex flex-col sm:flex-row justify-center w-full gap-4 mt-5">
                        <div className="max-w-[400px] listings-start break-words">
                            <p>{listing?.description}</p>
                        </div>
                        <div className="max-w-fit flex flex-col listings-start ">
                            <p><strong>Price:</strong> {listing.price}</p>
                            <p><strong>Listing Type:</strong> sell</p>
                            <p><strong>Seller:</strong> {listing.seller}</p>
                            <button className="mt-10 p-2 bg-accent-bg rounded-2xl w-[120px]">Make an offer</button>
                            <button className="mt-1 p-2 bg-light-green rounded-2xl w-[120px]">Contact seller</button>
                        </div>
                    </section>
                </div>
            )}
        </div>


    );
};
```
<br><br>

# Self-Assessment: Header Component

### Strengths
- **Clarity**: The component is cleanly written and easy to understand.
- **Separation of Concerns**: Properly uses props (`loggedIn`) to determine the displayed navigation.
- **Responsive Design**: Utilizes TailwindCSS for styling, ensuring flexibility and consistency.
- **Reusability**: Encapsulates `Header` functionality, making it reusable and testable.

### Weaknesses
- **Hardcoded Values**: Logo and classNames like `logo` and `bg-dark-green` could benefit from configurable or dynamic inputs.

### Improvements
- Externalize `logo` as a prop to improve reusability.
- Add prop type definitions for `Logo`, `AuthenticatedNav`, and `UnauthenticatedNav` if used elsewhere.


```js
// Header.tsx

interface HeaderProps {
    loggedIn: boolean;
}

const Header: React.FC<HeaderProps> = ({ loggedIn }) => {
    return (
        <nav className="sticky z-50 top-0 flex items-center justify-between p-4 bg-dark-green text-white w-full max-h-[60px]">
            <Logo logo={logo} />
            <div className="flex items-center ml-auto space-x-4">
                {loggedIn ? <AuthenticatedNav /> : <UnauthenticatedNav />}
            </div>
        </nav>
    );
};
```
<br><br>

# Self-Assessment: AuthenticatedNav Component

## Strengths
- **Simplicity**: The component is straightforward and focuses on rendering authenticated user actions.
- **Responsive Design**: Uses flexbox and TailwindCSS to ensure a clean, responsive layout.
- **Visual Clarity**: Well-defined classNames make it visually appealing with easy customization.

## Weaknesses
- **Hardcoding**: Avatar URL is hardcoded, reducing flexibility and scalability.
- **Code Coupling**: Dependence on specific URLs (`/profile`, `/make-listing`) reduces modularity.

## Improvements
- Replace hardcoded avatar URL with a dynamic prop or context value for user-specific data.
- Use constants or a configuration file for navigation paths to enhance maintainability.


```js
// AuthenticateNav.tsx

const AuthenticatedNav = () => {
    
    return (
        <div className="flex flex-row shrink-0 m-2">


            <a href="/profile" className="flex items-center rounded-full">
                <img className="h-[40px] w-[40px]"src="https://avatar.iran.liara.run/public/37" alt="" />
            </a>
            <Link
                to="/make-listing"
                className="flex max-h-[40px] items-center rounded-md px-3 py-1 m-2 text-2xl font-bold bg-orange-600">
                Make a Listing
            </Link>
        </div>
    );
}
```
<br><br>

# Self-Assessment: Logo Component

## Strengths
- **Simplicity**: The component is minimalistic and serves its purpose effectively.
- **Reusability**: Accepts `logo` as a prop, making it versatile for different contexts.
- **Clarity**: Easy to read and integrate within other components.

## Weaknesses
- **Type Safety**: The use of `any` for the prop type undermines type safety and clarity.

## Improvements
- Replace `any` with a proper type definition, such as `logo: string` for better type safety.
- Make the `alt` text customizable via props to accommodate different use cases.
- Add a fallback mechanism or error handling for cases where the `logo` prop is not provided.


```js
//Logo.tsx

const Logo = ({ logo }:any) => (
    <Link to="/">
        <img className="h-10" src={logo} alt="SwapSpace" />
    </Link>
);

```
# Self-Assessment: UnauthenticatedNav Component

## Strengths
- **Simplicity**: Clean and focused on rendering navigation options for unauthenticated users.
- **Responsive Design**: Utilizes TailwindCSS for consistent and responsive styling.
- **Readability**: Easy-to-understand layout with clear navigation paths.

## Weaknesses
- **Code Flexibility**: Hardcoded paths (`/login` and `/sign-up`) reduce reusability in different contexts.
- **Consistency**: Mixes `href` and `Link` components, which could lead to inconsistency in behavior.

## Improvements
- Extract URLs into a constants file for better maintainability and reusability.
- Standardize the usage of navigation elements (e.g., use `Link` consistently instead of mixing with `a`).

```js
//UnauthenticatedNav.tsx

const UnauthenticatedNav = () => (
    <>
        <a href="/login" className="flex max-h-[60px] items-center rounded-md px-3 py-1 text-2xl font-bold bg-light-green">
            Login
        </a>
        <Link
            to="/sign-up"
            className="flex max-h-[60px] items-center rounded-md px-3 py-1 text-2xl font-bold bg-orange-600"
        >
            Sign Up
        </Link>
    </>
);
```
<br><br>

# Self-Assessment: Home Component


## Strengths
- **Dynamic Rendering**: Uses `Array.map` to dynamically generate a list of `FeaturedItem` components, improving scalability.
- **Responsiveness**: Employs TailwindCSS grid utilities for a responsive layout.
- **Component Reuse**: Encapsulates logic into child components (`SearchBar` and `FeaturedItem`), promoting modularity.

## Weaknesses
- **Hardcoded Data**: Example data is hardcoded, which limits flexibility for real-world usage.
- **Reusability**: Inline item creation within the `map` function could be refactored to a utility or external data source for cleaner code.

## Improvements
- Replace hardcoded example data with a dynamic data-fetching mechanism or context/provider pattern.
- Refactor the `map` logic to use mongoDB to improve maintainability.
- Extract styles and logic into smaller components or hooks for better readability and reusability.

```js
// Home.tsx

const Home: React.FC = () => {

    return (
        <div>
            <>
                <SearchBar />
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 container mx-auto'>
                    {[...Array(10)].map((_, i) =>
                        <FeaturedItem key={i} item={{
                            id: i+1,
                            name: "Example Item " + (i + 1),
                            location: "helsinki",
                            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!",
                            price: 100,
                            image: "https://picsum.photos/300?random=" + i,
                            date: new Date(),
                        }} />
                    )}
                </div>
            </>
        </div>
    )
}

```
