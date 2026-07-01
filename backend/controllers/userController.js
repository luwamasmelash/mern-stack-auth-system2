import User from '../models/User.js'

export const getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2
        const skip = (page - 1) * limit
        const total = await User.countDocuments();
        const users = await User.find().skip(skip).limit(limit).select("-password")
        res.status(200).json({
            users, total, totalPages: Math.ceil(total / limit), currentPage: page
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Internal server error while fetching users!' })
    }
}

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ message: 'User Not Found!' })
        }
        if(user.role === 'admin') {
            return res.status(403).json({ message: 'Cannot delete admin users' })
        }
        await User.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: 'User Deleted Successfully' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Internal server error while deleting a user!' })
    }
}

export const getProfile = async (req, res) => {
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: 'Unauthorized' })
        }
        const user = await User.findById(req.user.id).select("-password")
        if (!user) {
            return res.status(404).json({ message: 'User Not Found!' })
        }
        res.status(200).json(user)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Internal server error while getting a profile!' })
    }

}