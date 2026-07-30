package com.tripvibe.mapper;

import com.tripvibe.dto.response.UserResponse;
import com.tripvibe.entity.User;
import com.tripvibe.entity.Role;

public class UserMapper {


    public static UserResponse toResponse(User user){

        UserResponse response = new UserResponse();

        response.setId(user.getId());

        response.setFullName(
                user.getFullName()
        );

        response.setEmail(
                user.getEmail()
        );


        if(user.getRoles()!=null && !user.getRoles().isEmpty()){

            Role role =
                    user.getRoles()
                    .iterator()
                    .next();

            response.setRole(
                    role.getName().name()
            );

        }
        else{

            response.setRole("ROLE_USER");

        }


        response.setStatus(
                user.isEnabled()
                ? "Active"
                : "Inactive"
        );


        return response;

    }

}

