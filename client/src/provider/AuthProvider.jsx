import { useEffect, useState } from 'react'
import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from 'firebase/auth'
import axios from 'axios'
import { firebaseAuth, isFirebaseConfigured } from '../firebase/firebase.config'
import { AuthContext } from './AuthContext'
import { buildApiUrl } from '../utils/api'

const auth = firebaseAuth
const googleProvider = new GoogleAuthProvider()
const tokenStorageKey = 'volunteer-link-token'

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(Boolean(isFirebaseConfigured))
    const [token, setToken] = useState(localStorage.getItem(tokenStorageKey) || '')

    const syncToken = async currentUser => {
        if (!currentUser) {
            localStorage.removeItem(tokenStorageKey)
            setToken('')
            return
        }

        try {
            const { data } = await axios.post(buildApiUrl('/auth/token'), {
                email: currentUser.email,
                name: currentUser.displayName || currentUser.email,
                photoURL: currentUser.photoURL,
            })
            localStorage.setItem(tokenStorageKey, data.token)
            setToken(data.token)
        } catch (error) {
            console.error('Token sync failed:', error)
            localStorage.removeItem(tokenStorageKey)
            setToken('')
        }
    }

    const createUser = async (email, password) => {
        setLoading(true)
        if (!auth || !isFirebaseConfigured) {
            setLoading(false)
            throw new Error('Firebase authentication is not configured.')
        }
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password)
            await syncToken(result.user)
            return result
        } catch (error) {
            setLoading(false)
            throw error
        }
    }

    const signIn = async (email, password) => {
        setLoading(true)
        if (!auth || !isFirebaseConfigured) {
            setLoading(false)
            throw new Error('Firebase authentication is not configured.')
        }
        try {
            const result = await signInWithEmailAndPassword(auth, email, password)
            await syncToken(result.user)
            return result
        } catch (error) {
            setLoading(false)
            throw error
        }
    }

    const signInWithGoogle = async () => {
        setLoading(true)
        if (!auth || !isFirebaseConfigured) {
            setLoading(false)
            throw new Error('Firebase authentication is not configured.')
        }
        try {
            const result = await signInWithPopup(auth, googleProvider)
            await syncToken(result.user)
            return result
        } catch (error) {
            setLoading(false)
            throw error
        }
    }

    const logOut = async () => {
        setLoading(true)
        localStorage.removeItem(tokenStorageKey)
        setToken('')
        if (!auth || !isFirebaseConfigured) {
            setLoading(false)
            return Promise.resolve()
        }
        try {
            await signOut(auth)
        } finally {
            setLoading(false)
        }
    }

    const updateUserProfile = async (name, photo) => {
        if (!auth || !auth.currentUser || !isFirebaseConfigured) {
            return Promise.reject(new Error('Firebase authentication is not configured.'))
        }
        await updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo,
        })
        await syncToken(auth.currentUser)
    }

    useEffect(() => {
        if (!auth || !isFirebaseConfigured) {
            return undefined
        }

        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser)
            setLoading(false)
            syncToken(currentUser)
        })

        return () => unsubscribe()
    }, [])

    const authInfo = {
        user,
        setUser,
        loading,
        setLoading,
        createUser,
        signIn,
        signInWithGoogle,
        logOut,
        updateUserProfile,
        token,
        setToken,
        isFirebaseConfigured,
    }

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    )
}

export default AuthProvider
