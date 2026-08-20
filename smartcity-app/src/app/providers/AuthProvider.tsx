import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import SmartBlueLoader from "../../components/common/SmartBlueLoader";

import { auth, db } from "../../services/firebase/firebase";

import type {
  AppUser,
  UserRole,
} from "../../types/auth";


interface AuthContextValue {
  firebaseUser: User | null;
  user: AppUser | null;
  loading: boolean;
  role: UserRole | null;
  refreshProfile: () => Promise<void>;
}


const AuthContext = createContext<
  AuthContextValue | undefined
>(undefined);



export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [firebaseUser, setFirebaseUser] =
    useState<User | null>(null);


  const [user, setUser] =
    useState<AppUser | null>(null);


  const [loading, setLoading] =
    useState(true);



  const loadProfile = useCallback(
    async (currentUser: User) => {

      try {

        const userRef = doc(
          db,
          "users",
          currentUser.uid,
        );


        const snapshot =
          await getDoc(userRef);



        if (!snapshot.exists()) {


          const profile: AppUser = {

            uid: currentUser.uid,

            email: currentUser.email,

            displayName:
              currentUser.displayName ||
              null,

            role: "citizen",

          };


          await setDoc(userRef, {

            ...profile,

            createdAt:
              serverTimestamp(),

            updatedAt:
              serverTimestamp(),

          });



          setUser(profile);

          return;

        }



        const data =
          snapshot.data();



        const role =
          (data.role || "citizen") as UserRole;



        setUser({

          uid: currentUser.uid,

          email: currentUser.email,

          displayName:
            currentUser.displayName ||
            data.displayName ||
            data.name ||
            null,

          role,

        });



      } catch (error) {


        console.error(
          "SmartBlue profile loading error:",
          error,
        );



        setUser({

          uid: currentUser.uid,

          email: currentUser.email,

          displayName:
            currentUser.displayName ||
            null,

          role: "citizen",

        });


      }

    },
    [],
  );




  useEffect(() => {


    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (currentUser) => {


          setFirebaseUser(currentUser);



          if (currentUser) {

            await loadProfile(currentUser);

          } else {

            setUser(null);

          }



          setLoading(false);


        },
      );



    return unsubscribe;


  }, [loadProfile]);





  const refreshProfile =
    useCallback(async () => {


      if (firebaseUser) {

        await loadProfile(firebaseUser);

      }


    }, [
      firebaseUser,
      loadProfile,
    ]);





  const value =
    useMemo(
      () => ({

        firebaseUser,

        user,

        loading,

        role:
          user?.role ?? null,

        refreshProfile,

      }),

      [
        firebaseUser,

        user,

        loading,

        refreshProfile,

      ],
    );





  return (

    <AuthContext.Provider value={value}>

      {loading ? (

        <SmartBlueLoader />

      ) : (

        children

      )}

    </AuthContext.Provider>

  );

}





export function useAuth() {


  const context =
    useContext(AuthContext);



  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider",
    );

  }



  return context;


}