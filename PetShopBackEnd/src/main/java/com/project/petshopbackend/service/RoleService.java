package com.project.petshopbackend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.project.petshopbackend.entity.Role;
import com.project.petshopbackend.repository.IRoleRepository;

import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class RoleService {

	private final IRoleRepository roleRepository;

	public List<Role> findAll() {
		return roleRepository.findAll();
	}

	public Role getById(int id) {
		Optional<Role> opt = roleRepository.findById(id);
		return opt.orElse(null);
	}

	public Role saveOrUpdate(Role role) {
		return roleRepository.save(role);
	}

	public Role getRoleByName(String name) {
		Optional<Role> opt = roleRepository.findByName(name);
		return opt.orElse(new Role());
	}

	@Transactional
	public void deleteRoleById(int id) {
		roleRepository.deleteById(id);
	}

	@Transactional
	public void inactiveRole(Role role) {
		roleRepository.save(role);
	}
}
