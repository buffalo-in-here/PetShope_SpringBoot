package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.util.Date;

@MappedSuperclass
@Getter
@Setter
public abstract class BaseEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Integer id;

	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@Column(name = "create_date", nullable = true)
	private Date createDate;

	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@Column(name = "update_date", nullable = true)
	private Date updateDate;

	@Column(name = "status", nullable = true)
	private Boolean status = Boolean.TRUE;

	public BaseEntity() {
		super();
	}

	public BaseEntity(Integer id, Date createDate, Date updateDate, Boolean status) {
		super();
		this.id = id;
		this.createDate = createDate;
		this.updateDate = updateDate;
		this.status = status;
	}
}
