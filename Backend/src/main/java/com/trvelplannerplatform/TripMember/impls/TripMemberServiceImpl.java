package com.trvelplannerplatform.TripMember.impls;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.TripMember.dtos.AcceptInvitationResponse;
import com.trvelplannerplatform.TripMember.dtos.GetAllTripMembersResponse;
import com.trvelplannerplatform.TripMember.dtos.InviteTripMemberRequest;
import com.trvelplannerplatform.TripMember.dtos.InviteTripMemberResponse;
import com.trvelplannerplatform.TripMember.dtos.RejectInvitationResponse;
import com.trvelplannerplatform.TripMember.dtos.RemoveTripMemberResponse;
import com.trvelplannerplatform.TripMember.interfaces.TripMemberService;
import com.trvelplannerplatform.TripMember.services.AcceptInvitationService;
import com.trvelplannerplatform.TripMember.services.GetAllTripMembersService;
import com.trvelplannerplatform.TripMember.services.InviteTripMemberService;
import com.trvelplannerplatform.TripMember.services.RejectInvitationService;
import com.trvelplannerplatform.TripMember.services.RemoveTripMemberService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class TripMemberServiceImpl implements TripMemberService {

	 private final InviteTripMemberService inviteTripMemberService;

	 private final GetAllTripMembersService getAllTripMembersService;

	 private final AcceptInvitationService acceptInvitationService;

	 private final RejectInvitationService rejectInvitationService;

	 private final RemoveTripMemberService removeTripMemberService;
	
	
	@Override
    public InviteTripMemberResponse inviteMember(InviteTripMemberRequest request) {
        return inviteTripMemberService.invite(request);
    }

    @Override
    public GetAllTripMembersResponse getAllMembers(Long tripId) {
        return getAllTripMembersService.getAllMembers(tripId);
    }

    @Override
    public AcceptInvitationResponse acceptInvitation(Long memberId) {
        return acceptInvitationService.accept(memberId);
    }

    @Override
    public RejectInvitationResponse rejectInvitation(Long memberId) {
        return rejectInvitationService.reject(memberId);
    }

    @Override
    public RemoveTripMemberResponse removeMember(Long memberId) {
        return removeTripMemberService.remove(memberId);
    }

}
