package com.project.petshopbackend.service;

import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserdetailServiceJw implements UserDetailsService {

	private final IUserRepository userRepository;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		Optional<User> opt = userRepository.findByUsernameAndStatusTrue(username);
		return opt.orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
	}
}
