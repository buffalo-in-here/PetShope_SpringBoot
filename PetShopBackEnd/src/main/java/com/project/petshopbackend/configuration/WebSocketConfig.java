package com.project.petshopbackend.configuration;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * Cấu hình WebSocket với STOMP protocol.
 * - Endpoint kết nối: /ws (hỗ trợ SockJS fallback)
 * - Prefix gửi từ client đến server: /app
 * - Prefix nhận từ server: /topic (broadcast), /user (private)
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Client lắng nghe trên /topic/... và /user/...
        config.enableSimpleBroker("/topic", "/user");
        // Client gửi message đến /app/...
        config.setApplicationDestinationPrefixes("/app");
        // Prefix dùng cho private message (/user/...)
        config.setUserDestinationPrefix("/user");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Endpoint WebSocket, hỗ trợ SockJS fallback cho browser cũ
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")
                .withSockJS();
    }
}
