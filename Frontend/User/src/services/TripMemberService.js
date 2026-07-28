import API from "../config/axiosConfig";

/*
====================================
Invite Member
POST /api/user/v1/trip-members/invite
====================================
*/
export const inviteMember = (inviteRequest) => {

    return API.post(
        "/trip-members/invite",
        inviteRequest
    );

};


/*
====================================
Get Members By Trip
GET /api/user/v1/trip-members/{tripId}
====================================
*/
export const getTripMembers = (tripId) => {

    return API.get(
        `/trip-members/${tripId}`
    );

};


/*
====================================
Accept Invitation
PUT /api/user/v1/trip-members/{memberId}/accept
====================================
*/
export const acceptMember = (memberId) => {

    return API.put(
        `/trip-members/${memberId}/accept`
    );

};


/*
====================================
Reject Invitation
PUT /api/user/v1/trip-members/{memberId}/reject
====================================
*/
export const rejectMember = (memberId) => {

    return API.put(
        `/trip-members/${memberId}/reject`
    );

};


/*
====================================
Remove Member
DELETE /api/user/v1/trip-members/{memberId}
====================================
*/
export const removeMember = (memberId) => {

    return API.delete(
        `/trip-members/${memberId}`
    );

};