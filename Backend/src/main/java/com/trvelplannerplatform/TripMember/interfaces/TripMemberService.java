package com.trvelplannerplatform.TripMember.interfaces;

import com.trvelplannerplatform.TripMember.dtos.AcceptInvitationResponse;
import com.trvelplannerplatform.TripMember.dtos.GetAllTripMembersResponse;
import com.trvelplannerplatform.TripMember.dtos.InviteTripMemberRequest;
import com.trvelplannerplatform.TripMember.dtos.InviteTripMemberResponse;
import com.trvelplannerplatform.TripMember.dtos.RejectInvitationResponse;
import com.trvelplannerplatform.TripMember.dtos.RemoveTripMemberResponse;

public interface TripMemberService {
	
	  public InviteTripMemberResponse inviteMember(InviteTripMemberRequest request);

	  public GetAllTripMembersResponse getAllMembers(Long tripId);

	  public AcceptInvitationResponse acceptInvitation(Long memberId);

	  public RejectInvitationResponse rejectInvitation(Long memberId);

	  public RemoveTripMemberResponse removeMember(Long memberId);

}
