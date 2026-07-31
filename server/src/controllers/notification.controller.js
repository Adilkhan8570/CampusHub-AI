import Notification from "../models/Notification.model.js";

import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

/* =====================================================
                Get User Notifications
===================================================== */

export const getNotifications = asyncHandler(async (req, res) => {

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 15;

    const skip = (page - 1) * limit;

    const [notifications, total] = await Promise.all([

        Notification.find({

            receiver: req.user._id,

        })

            .populate(

                "sender",

                "name avatarUrl role"

            )

            .sort({

                createdAt: -1,

            })

            .skip(skip)

            .limit(limit),

        Notification.countDocuments({

            receiver: req.user._id,

        }),

    ]);

    return res.status(200).json(

        new ApiResponse(

            200,

            {

                notifications,

                pagination: {

                    total,

                    page,

                    pages: Math.ceil(

                        total / limit

                    ),

                },

            },

            "Notifications fetched successfully"

        )

    );

});

/* =====================================================
                Get Unread Count
===================================================== */

export const getUnreadCount = asyncHandler(async (req, res) => {

    const unread = await Notification.countDocuments({

        receiver: req.user._id,

        isRead: false,

    });

    return res.status(200).json(

        new ApiResponse(

            200,

            {

                unread,

            },

            "Unread notification count"

        )

    );

});

/* =====================================================
                Mark One Notification Read
===================================================== */

export const markAsRead = asyncHandler(async (req, res) => {

    const notification = await Notification.findById(

        req.params.id

    );

    if (!notification) {

        throw new ApiError(

            404,

            "Notification not found"

        );

    }

    if (

        notification.receiver.toString() !==

        req.user._id.toString()

    ) {

        throw new ApiError(

            403,

            "Unauthorized"

        );

    }

    notification.isRead = true;

    await notification.save({

        validateBeforeSave: false,

    });

    return res.status(200).json(

        new ApiResponse(

            200,

            notification,

            "Notification marked as read"

        )

    );

});
/* =====================================================
                Mark All Notifications Read
===================================================== */

export const markAllAsRead = asyncHandler(async (req, res) => {

    await Notification.updateMany(

        {

            receiver: req.user._id,

            isRead: false,

        },

        {

            $set: {

                isRead: true,

            },

        }

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            {},

            "All notifications marked as read"

        )

    );

});

/* =====================================================
                Delete Notification
===================================================== */

export const deleteNotification = asyncHandler(async (req, res) => {

    const notification = await Notification.findById(

        req.params.id

    );

    if (!notification) {

        throw new ApiError(

            404,

            "Notification not found"

        );

    }

    if (

        notification.receiver.toString() !==

        req.user._id.toString()

    ) {

        throw new ApiError(

            403,

            "Unauthorized"

        );

    }

    await notification.deleteOne();

    return res.status(200).json(

        new ApiResponse(

            200,

            {},

            "Notification deleted successfully"

        )

    );

});

/* =====================================================
                Delete All Notifications
===================================================== */

export const deleteAllNotifications = asyncHandler(async (req, res) => {

    await Notification.deleteMany({

        receiver: req.user._id,

    });

    return res.status(200).json(

        new ApiResponse(

            200,

            {},

            "All notifications deleted"

        )

    );

});

/* =====================================================
            Create Notification Helper
===================================================== */

export const createNotification = async (

    receiver,

    sender,

    title,

    message,

    type,

    link = ""

) => {

    try {

        await Notification.create({

            receiver,

            sender,

            title,

            message,

            type,

            link,

        });

    }

    catch (error) {

        console.log(

            "Notification Error:",

            error.message

        );

    }

};