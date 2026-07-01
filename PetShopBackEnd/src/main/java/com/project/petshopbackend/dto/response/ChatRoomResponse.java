package com.project.petshopbackend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatRoomResponse {
    private Integer id;
    private String type;   // DIRECT | GROUP
    private String name;
    private Date createDate;
    private List<ChatMemberResponse> members;
    private ChatMessageResponse lastMessage; // tin nhắn mới nhất (có thể null)
}
