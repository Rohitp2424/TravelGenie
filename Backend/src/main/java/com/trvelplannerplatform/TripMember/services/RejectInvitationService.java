package com.trvelplannerplatform.TripMember.services;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.trvelplannerplatform.TripMember.dtos.RejectInvitationResponse;
import com.trvelplannerplatform.TripMember.entities.TripMember;
import com.trvelplannerplatform.TripMember.enums.InvitationStatus;
import com.trvelplannerplatform.TripMember.helper.TripMemberHelper;
import com.trvelplannerplatform.TripMember.interfaces.TripMemberRepository;
import com.trvelplannerplatform.TripMember.mapper.TripMemberMapper;
import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class RejectInvitationService {

	 private final TripMemberRepository tripMemberRepository;

	 private final TripMemberHelper tripMemberHelper;

	 private final TripMemberMapper tripMemberMapper;

	public RejectInvitationResponse reject(Long memberId) {
		
		log.info("Reject invitation request received for Member Id : {}", memberId);

        // Get logged-in user
        User loggedInUser = tripMemberHelper.getLoggedInUser();

        // Fetch invitation
        TripMember tripMember = tripMemberHelper.getTripMember(memberId);

        // Validate invitation belongs to logged-in user
        tripMemberHelper.validateInvitationOwner(loggedInUser, tripMember);

        // Validate invitation is still pending
        tripMemberHelper.validatePendingInvitation(tripMember);
        
        try {

            tripMember.setInvitationStatus(InvitationStatus.REJECTED);
            tripMember.setUpdatedAt(LocalDateTime.now());

            tripMember = tripMemberRepository.save(tripMember);

            log.info("Invitation rejected successfully for Member Id : {}",
                    tripMember.getId());

        } catch (Exception ex) {

            log.error("Failed to reject invitation for Member Id : {}",
                    memberId, ex);

            throw new UserValidationException(
                    ErrorCodeEnum.TRIP_MEMBER_UPDATE_FAILED.getCode(),
                    ErrorCodeEnum.TRIP_MEMBER_UPDATE_FAILED.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);

        }
        RejectInvitationResponse response =
                tripMemberMapper.toRejectResponse(tripMember);

        log.info("Returning RejectInvitationResponse : {}", response);

        return response;
	}

}
